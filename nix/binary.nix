# The released app and its command-line tool, repackaged from the official .deb: nothing is compiled,
# so installing takes seconds instead of a Rust + pnpm build. nix/release.json (version, URL and hash
# per system) is updated after every release by the "nix hashes" job of the release workflow.
{
  lib,
  stdenv,
  fetchurl,
  dpkg,
  autoPatchelfHook,
  wrapGAppsHook3,
  webkitgtk_4_1,
  gtk3,
  glib-networking,
  libsoup_3,
  librsvg,
  libsecret,
  openssl,
  dbus,
  sqlite,
  release,
  branding,
}:

let
  src = release.${stdenv.hostPlatform.system};
in
stdenv.mkDerivation {
  pname = "${branding.binaryName}-bin";
  inherit (release) version;

  src = fetchurl { inherit (src) url hash; };

  nativeBuildInputs = [
    dpkg
    autoPatchelfHook
    wrapGAppsHook3
  ];

  buildInputs = [
    webkitgtk_4_1
    gtk3
    glib-networking
    libsoup_3
    librsvg
    libsecret
    openssl
    dbus
    sqlite
    stdenv.cc.cc.lib
  ];

  unpackPhase = "dpkg-deb -x $src .";
  dontConfigure = true;
  dontBuild = true;

  installPhase = ''
    runHook preInstall
    mkdir -p $out
    cp -r usr/bin usr/share $out/
    # the desktop entry is named after the app ID so Wayland docks (COSMIC, GNOME) match the window
    mv $out/share/applications/*.desktop $out/share/applications/${branding.appId}.desktop
    runHook postInstall
  '';

  meta = {
    description = "${branding.description} (official release build)";
    homepage = branding.repository;
    license = lib.licenses.agpl3Plus;
    mainProgram = "${branding.binaryName}-app";
    platforms = [
      "x86_64-linux"
      "aarch64-linux"
    ];
    sourceProvenance = [ lib.sourceTypes.binaryNativeCode ];
  };
}
