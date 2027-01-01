import { Outlet } from 'react-router-dom';

export default function BaseLayout() {
  return (
    <div className="flex min-h-dvh justify-center bg-background-300">
      <div className="relative w-full max-w-[440px] bg-background-100 text-text-200">
        <Outlet />
      </div>
    </div>
  );
}
