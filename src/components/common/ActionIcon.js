import Svg, { Circle, Path } from 'react-native-svg';

const PATHS = {
  search: <><Circle cx="10.8" cy="10.8" r="6.8" /><Path d="m16 16 4.5 4.5" /></>,
  clear: <Path d="m6 6 12 12M18 6 6 18" />,
  plus: <Path d="M12 5v14M5 12h14" />,
  heart: <Path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10A4.6 4.6 0 0 1 12 6.2a4.6 4.6 0 0 1 8.8 2.6Z" />,
  more: <><Circle cx="5" cy="12" r="1" fill="#111111" /><Circle cx="12" cy="12" r="1" fill="#111111" /><Circle cx="19" cy="12" r="1" fill="#111111" /></>,
};

export default function ActionIcon({ name, size = 20, color = '#111111', filled = false }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} stroke={color} strokeWidth={name === 'more' ? 2.5 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      {PATHS[name]}
    </Svg>
  );
}
