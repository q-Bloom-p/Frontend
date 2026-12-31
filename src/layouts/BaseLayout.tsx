import { Outlet } from 'react-router-dom';

export default function BaseLayout() {
  return (
    <div className="bg-background-300 flex min-h-dvh justify-center">
      <div className="bg-background-100 text-text-200 relative w-full max-w-[440px]">
        <Outlet />
      </div>
    </div>
  );
}
