import { StyleSheet, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

export default function VeltroBrandHeader({ style }) {
  return (
    <View accessible accessibilityLabel="Veltro" style={[styles.brand, style]}>
      <Svg width={28} height={28} viewBox="0 0 512 512">
        <Path fill="#000000" d="M192.5 232.5 C192.5 256.5 170 272.5 147 272.5 C111 272.5 82 243.5 82 207.5 C82 171.5 111 142.5 147 142.5 C183 142.5 212 171.5 212 207.5 C212 220 208.5 231.5 202.5 241.5 C198.5 248 202.5 256.5 210 256.5 C215.5 256.5 220.5 253.5 223.5 248.5 L296 128 C316 94.5 359.5 83.5 393 103.5 C426.5 123.5 437.5 167 417.5 200.5 L298.5 398.5 C278.5 432 235 443 201.5 423 C183 412 172 392.5 172 371 L172 264 C172 251.5 192.5 243 192.5 232.5 Z" transform="translate(0 20)" />
      </Svg>
      <Svg width={45.76} height={16.016} viewBox="0 0 1000 350">
        <G stroke="#000000" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <Path strokeWidth={36} d="M22 138 C56 82 122 21 168 21 C198 21 198 62 184 115 C162 198 148 272 152 308 C155 330 178 332 198 310 C232 272 275 182 302 90 C312 56 308 32 290 30 C270 28 255 58 256 88 C258 112 276 124 298 128" />
          <Path d="M318 248 C352 232 388 186 398 144 C402 128 382 122 362 138 C328 166 308 232 312 298 C314 322 328 328 346 326 C386 322 438 274 494 198 C536 140 568 78 562 56 C556 38 530 38 512 62 C476 112 442 212 442 294 C442 320 456 328 478 326 C516 324 560 278 600 198 C626 146 646 108 654 88" />
          <Path d="M654 88 C634 134 598 218 580 288 C574 314 582 328 602 326 C636 322 676 266 704 190 C716 156 718 136 728 134 C742 132 760 148 778 144" />
          <Path strokeWidth={30} d="M584 160 Q626 151 668 144" />
          <Path d="M778 144 C760 190 734 256 732 298 C732 320 744 328 762 326 C792 324 816 298 836 250" />
          <Path d="M962 156 C942 132 886 142 854 196 C828 240 830 296 858 318 C886 338 926 306 944 242 C956 202 962 170 962 156" />
          <Path d="M962 156 C952 210 932 276 934 310 C936 328 956 332 980 278" />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 0, marginBottom: 12 },
});
