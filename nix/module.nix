# Shared by the NixOS and home-manager modules: `programs.paperlines.enable = true;`
{ self, branding }:
{ config, lib, pkgs, ... }:
let
  cfg = config.programs.${branding.binaryName};
in
{
  options.programs.${branding.binaryName} = {
    enable = lib.mkEnableOption "${branding.displayName}, a local-first reference manager";
    package = lib.mkOption {
      type = lib.types.package;
      default = self.packages.${pkgs.stdenv.hostPlatform.system}.default;
      defaultText = lib.literalMD "the flake's default package (the official release build)";
      description = ''
        The package to install. Use `inputs.${branding.binaryName}.packages.''${system}.source` to
        build from source instead of using the official release build.
      '';
    };
  };
}
