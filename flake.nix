{
  description = "Local-first reference manager: library, notes and citation graph";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs }:
    let
      branding = builtins.fromJSON (builtins.readFile ./branding/branding.json);
      systems = [
        "x86_64-linux"
        "aarch64-linux"
      ];
      forAll = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
      # built from this checkout (slow: Rust + pnpm)
      package =
        pkgs:
        pkgs.callPackage ./nix/package.nix {
          inherit branding;
          src = self;
        };
      # the official release, repackaged from its .deb (fast: nothing is compiled)
      binary =
        pkgs:
        pkgs.callPackage ./nix/binary.nix {
          inherit branding;
          release = builtins.fromJSON (builtins.readFile ./nix/release.json);
        };
      module = import ./nix/module.nix { inherit self branding; };
    in
    {
      packages = forAll (pkgs: {
        # the release build: `nix profile install github:Paperlines/paperlines` takes seconds
        default = binary pkgs;
        ${branding.binaryName} = binary pkgs;
        source = package pkgs;
      });

      # NixOS:        imports = [ inputs.<name>.nixosModules.default ]; programs.<name>.enable = true;
      # home-manager: imports = [ inputs.<name>.homeManagerModules.default ]; programs.<name>.enable = true;
      nixosModules.default =
        { config, lib, pkgs, ... }:
        {
          imports = [ module ];
          config = lib.mkIf config.programs.${branding.binaryName}.enable {
            environment.systemPackages = [ config.programs.${branding.binaryName}.package ];
          };
        };
      homeManagerModules.default =
        { config, lib, pkgs, ... }:
        {
          imports = [ module ];
          config = lib.mkIf config.programs.${branding.binaryName}.enable {
            home.packages = [ config.programs.${branding.binaryName}.package ];
          };
        };

      # or: nixpkgs.overlays = [ inputs.<name>.overlays.default ]; (pkgs.<name> = release build,
      # pkgs.<name>-source = built from source)
      overlays.default = final: _prev: {
        ${branding.binaryName} = binary final;
        "${branding.binaryName}-source" = package final;
      };

      apps = forAll (pkgs: {
        default = {
          type = "app";
          program = "${binary pkgs}/bin/${branding.binaryName}-app";
        };
        cli = {
          type = "app";
          program = "${binary pkgs}/bin/${branding.cliCommand}";
        };
      });

      # `nix develop`: everything for `pnpm tauri dev`, the tests and the CLI
      devShells = forAll (pkgs: {
        default = pkgs.mkShell {
          inputsFrom = [ (package pkgs) ];
          packages = with pkgs; [
            cargo
            rustc
            clippy
            rustfmt
            rust-analyzer
            cargo-tauri
            nodejs
            pnpm
          ];
          # GSettings schemas and TLS for WebKitGTK when running from the shell
          shellHook = ''
            export XDG_DATA_DIRS="${pkgs.gsettings-desktop-schemas}/share/gsettings-schemas/${pkgs.gsettings-desktop-schemas.name}:${pkgs.gtk3}/share/gsettings-schemas/${pkgs.gtk3.name}:$XDG_DATA_DIRS"
            export GIO_MODULE_DIR="${pkgs.glib-networking}/lib/gio/modules/"
          '';
        };
      });

      # `nix flake check` builds from source, which also catches a stale pnpm hash; the release
      # build is checked after each release
      checks = forAll (pkgs: {
        package = package pkgs;
        release = binary pkgs;
      });

      formatter = forAll (pkgs: pkgs.nixfmt-rfc-style);
    };
}
