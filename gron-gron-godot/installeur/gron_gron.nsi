; Installeur Windows de Gron Gron, avec désinstalleur.
; Fabrication : makensis -DJEU=chemin/du/jeu.exe -DVERSION=0.2 -DSORTIE=chemin/installeur.exe gron_gron.nsi
; Installe pour l'utilisateur seulement : pas besoin du mot de passe administrateur.
Unicode true
!include MUI2.nsh
!include FileFunc.nsh

!define CLE "Software\Microsoft\Windows\CurrentVersion\Uninstall\GronGron"

Name "Gron Gron"
OutFile "${SORTIE}"
InstallDir "$LOCALAPPDATA\Programs\GronGron"
RequestExecutionLevel user
SetCompressor /SOLID lzma
BrandingText "Gron Gron ${VERSION}"
VIProductVersion "${VERSION}.0.0"
VIAddVersionKey /LANG=1036 "ProductName" "Gron Gron"
VIAddVersionKey /LANG=1036 "FileDescription" "Installeur de Gron Gron"
VIAddVersionKey /LANG=1036 "FileVersion" "${VERSION}"
VIAddVersionKey /LANG=1036 "LegalCopyright" ""

!define MUI_ICON "gron_gron.ico"
!define MUI_UNICON "gron_gron.ico"
!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\GronGron.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Jouer tout de suite"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "French"

Section "Gron Gron"
  SetOutPath "$INSTDIR"
  File "/oname=GronGron.exe" "${JEU}"
  File "gron_gron.ico"
  File "LICENCES.txt"
  WriteUninstaller "$INSTDIR\Desinstaller.exe"

  CreateDirectory "$SMPROGRAMS\Gron Gron"
  CreateShortcut "$SMPROGRAMS\Gron Gron\Gron Gron.lnk" "$INSTDIR\GronGron.exe" "" "$INSTDIR\gron_gron.ico"
  CreateShortcut "$SMPROGRAMS\Gron Gron\Désinstaller Gron Gron.lnk" "$INSTDIR\Desinstaller.exe"
  CreateShortcut "$DESKTOP\Gron Gron.lnk" "$INSTDIR\GronGron.exe" "" "$INSTDIR\gron_gron.ico"

  ; pour apparaître dans Paramètres > Applications
  WriteRegStr HKCU "${CLE}" "DisplayName" "Gron Gron"
  WriteRegStr HKCU "${CLE}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${CLE}" "DisplayIcon" "$INSTDIR\gron_gron.ico"
  WriteRegStr HKCU "${CLE}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${CLE}" "UninstallString" '"$INSTDIR\Desinstaller.exe"'
  WriteRegStr HKCU "${CLE}" "QuietUninstallString" '"$INSTDIR\Desinstaller.exe" /S'
  WriteRegDWORD HKCU "${CLE}" "NoModify" 1
  WriteRegDWORD HKCU "${CLE}" "NoRepair" 1
  ${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
  IntFmt $0 "0x%08X" $0
  WriteRegDWORD HKCU "${CLE}" "EstimatedSize" "$0"
SectionEnd

Section "Uninstall"
  essai:
  ClearErrors
  Delete "$INSTDIR\GronGron.exe"
  IfErrors 0 suite
    MessageBox MB_RETRYCANCEL "Gron Gron est encore ouvert. Ferme le jeu, puis réessaie." /SD IDCANCEL IDRETRY essai
    Abort
  suite:
  ; on n'efface que les fichiers posés par l'installeur
  Delete "$INSTDIR\gron_gron.ico"
  Delete "$INSTDIR\LICENCES.txt"
  Delete "$INSTDIR\Desinstaller.exe"
  RMDir "$INSTDIR"
  Delete "$SMPROGRAMS\Gron Gron\Gron Gron.lnk"
  Delete "$SMPROGRAMS\Gron Gron\Désinstaller Gron Gron.lnk"
  RMDir "$SMPROGRAMS\Gron Gron"
  Delete "$DESKTOP\Gron Gron.lnk"
  DeleteRegKey HKCU "${CLE}"
SectionEnd
