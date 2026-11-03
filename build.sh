#!/bin/bash
# Builds orbita.apk without Gradle. Requires ANDROID_HOME with build-tools;34.0.0 and platforms;android-34.
set -e
cd "$(dirname "$0")"
BT=$ANDROID_HOME/build-tools/34.0.0
JAR=$ANDROID_HOME/platforms/android-34/android.jar
OUT=build
rm -rf $OUT && mkdir -p $OUT/gen $OUT/classes $OUT/dex
$BT/aapt2 compile --dir app/res -o $OUT/res.zip
$BT/aapt2 link -I $JAR --manifest app/AndroidManifest.xml -A app/assets \
  --min-sdk-version 21 --target-sdk-version 34 --java $OUT/gen -o $OUT/unsigned.apk $OUT/res.zip
javac --release 11 -cp $JAR -d $OUT/classes $(find app/src $OUT/gen -name '*.java') 2>&1 | grep -v 'JAVA_TOOL_OPTIONS' || true
$BT/d8 --release --lib $JAR --min-api 21 --output $OUT/dex $(find $OUT/classes -name '*.class')
(cd $OUT/dex && zip -q ../unsigned.apk classes.dex)
$BT/zipalign -f 4 $OUT/unsigned.apk $OUT/aligned.apk
KS=${KEYSTORE:-$OUT/../orbita.keystore}
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -storepass orbita123 -keypass orbita123 -alias orbita \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Orbita" 2>/dev/null
$BT/apksigner sign --ks "$KS" --ks-pass pass:orbita123 --out orbita.apk $OUT/aligned.apk
$BT/apksigner verify orbita.apk && echo "OK: $(pwd)/orbita.apk"
