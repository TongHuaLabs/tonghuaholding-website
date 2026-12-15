import { useLocation } from '@reach/router';

export const useActiveMenu = (title: string): boolean => {
  const { pathname } = useLocation();

  return (
    ((pathname === '/' || pathname === '/th' || pathname === '/th/') &&
      title === 'หน้าหลัก') ||
    (pathname.includes('/businesses') && title === 'ธุรกิจในเครือ') ||
    (pathname.includes('/newsroom') && title === 'ข่าวและกิจกรรม') ||
    (pathname.includes('/about') && title === 'เกี่ยวกับบริษัท')
  );
};
