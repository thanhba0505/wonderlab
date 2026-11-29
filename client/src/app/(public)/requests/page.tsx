import type { Metadata } from 'next';
import { RequestListView } from '@/features/simulation-requests/components/request-list-view';

export const metadata: Metadata = {
  title: 'Đề xuất Bài toán & Lộ trình Thí nghiệm',
  description:
    'Gửi ý tưởng bài toán hoặc nghịch lý khoa học bạn muốn Wonderlab mô phỏng trực quan. Bình chọn những thí nghiệm yêu thích để định hình lộ trình phát triển của phòng Lab.',
  alternates: {
    canonical: '/requests',
  },
  openGraph: {
    title: 'Đề xuất Bài toán & Lộ trình Thí nghiệm',
    description:
      'Gửi ý tưởng bài toán hoặc nghịch lý khoa học bạn muốn Wonderlab mô phỏng trực quan. Bình chọn những thí nghiệm yêu thích để định hình lộ trình phát triển của phòng Lab.',
    url: '/requests',
  },
};

export default function SimulationRequestsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 w-full min-w-0">
      <RequestListView />
    </div>
  );
}
