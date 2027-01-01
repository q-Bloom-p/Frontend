import { createBrowserRouter } from 'react-router-dom';
import LoginPage from '@/pages/auth/LoginPage';
import TermsPage from '@/pages/auth/TermsPage';
import TermsDetailPage from '@/pages/auth/TermsDetailPage';
import HomePage from '@/pages/home/HomePage';
import AlbumPage from '@/pages/album/AlbumPage';
import PhotoDetailPage from '@/pages/album/PhotoDetailPage';
import BouquetPage from '@/pages/album/BouquetPage';
import CollectionPage from '@/pages/collection/CollectionPage';
import FlowerDetailPage from '@/pages/collection/FlowerDetailPage';
import MapPage from '@/pages/map/MapPage';
import MyPage from '@/pages/mypage/MyPage';
import SettingsPage from '@/pages/mypage/SettingsPage';
import BaseLayout from '@/layouts/BaseLayout';

export const router = createBrowserRouter([
  {
    element: <BaseLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/album', element: <AlbumPage /> },
      { path: '/collection', element: <CollectionPage /> },
      { path: '/map', element: <MapPage /> },
      { path: '/mypage', element: <MyPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/terms', element: <TermsPage /> },
      { path: '/terms/:termId', element: <TermsDetailPage /> },
      { path: '/album/photos/:photoId', element: <PhotoDetailPage /> },
      { path: '/album/bouquets/:bouquetId', element: <BouquetPage /> },
      { path: '/collection/:flowerId', element: <FlowerDetailPage /> },
      { path: '/settings', element: <SettingsPage /> },
    ],
  },
]);
