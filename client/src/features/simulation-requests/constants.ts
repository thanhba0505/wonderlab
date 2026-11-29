import { SimulationRequestStatus } from '@/lib/simulation-requests-api';

export const SIMULATION_CATEGORIES = [
  'Toán học & Xác suất',
  'Vật lý & Lượng tử',
  'Nghịch lý Logic & Triết học',
  'Lý thuyết Trò chơi & Nhận thức',
  'Khác',
] as const;

export const CATEGORY_LOCALIZATIONS: Record<string, { vi: string; en: string }> = {
  'Toán học & Xác suất': { vi: 'Toán học & Xác suất', en: 'Mathematics & Probability' },
  'Vật lý & Lượng tử': { vi: 'Vật lý & Lượng tử', en: 'Physics & Quantum Mechanics' },
  'Nghịch lý Logic & Triết học': {
    vi: 'Nghịch lý Logic & Triết học',
    en: 'Logic Paradoxes & Philosophy',
  },
  'Lý thuyết Trò chơi & Nhận thức': {
    vi: 'Lý thuyết Trò chơi & Nhận thức',
    en: 'Game Theory & Cognition',
  },
  Khác: { vi: 'Khác', en: 'Other' },
};

export interface StatusConfig {
  label: string;
  labelEn: string;
  variant: 'default' | 'outline' | 'violet' | 'amber' | 'emerald' | 'blue' | 'red';
  description: string;
  descriptionEn: string;
}

export const STATUS_CONFIG: Record<SimulationRequestStatus, StatusConfig> = {
  PENDING: {
    label: 'Chờ xem xét',
    labelEn: 'Pending',
    variant: 'default',
    description: 'Đề xuất mới gửi, ban biên tập đang xếp lịch đọc',
    descriptionEn: 'New submission queued for editorial triage',
  },
  UNDER_REVIEW: {
    label: 'Đang thẩm định',
    labelEn: 'Under Review',
    variant: 'violet',
    description: 'Đang phân tích tính khả thi và cơ sở khoa học',
    descriptionEn: 'Evaluating scientific foundation and interactive feasibility',
  },
  PLANNED: {
    label: 'Đã lên lịch',
    labelEn: 'Planned',
    variant: 'amber',
    description: 'Đã duyệt vào lộ trình phát triển của phòng Lab',
    descriptionEn: 'Approved for upcoming Lab development roadmap',
  },
  IN_DEVELOPMENT: {
    label: 'Đang phát triển',
    labelEn: 'In Development',
    variant: 'blue',
    description: 'Đội ngũ đang lập trình thuật toán và đồ họa tương tác',
    descriptionEn: 'Currently building simulation engine and interactive canvas',
  },
  COMPLETED: {
    label: 'Đã hoàn thành',
    labelEn: 'Completed',
    variant: 'emerald',
    description: 'Đã ra mắt chính thức trong Phòng Lab thực nghiệm',
    descriptionEn: 'Launched and available in the Wonderlab experimental suite',
  },
  REJECTED: {
    label: 'Chưa khả thi',
    labelEn: 'Declined',
    variant: 'red',
    description: 'Trùng lặp hoặc chưa phù hợp với định dạng mô phỏng',
    descriptionEn: 'Duplicate topic or incompatible with interactive simulation format',
  },
};
