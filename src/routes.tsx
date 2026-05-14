import HomePage from './pages/HomePage';
import HealthConsultationPage from './pages/HealthConsultationPage';
import FeedingGuidePage from './pages/FeedingGuidePage';
import DiseasePreventionPage from './pages/DiseasePreventionPage';
import BehaviorTrainingPage from './pages/BehaviorTrainingPage';
import KnowledgeBasePage from './pages/KnowledgeBasePage';
import AIAssistantPage from './pages/AIAssistantPage';
import PetProfilePage from './pages/PetProfilePage';
import PetCommunityPage from './pages/PetCommunityPage';
import StrayCatRescuePage from './pages/StrayCatRescuePage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: '首页',
    path: '/',
    element: <HomePage />,
    visible: true
  },
  {
    name: '愈见咨询',
    path: '/health-consultation',
    element: <HealthConsultationPage />,
    visible: true
  },
  {
    name: '科学养育',
    path: '/feeding-guide',
    element: <FeedingGuidePage />,
    visible: true
  },
  {
    name: '疾病预防',
    path: '/disease-prevention',
    element: <DiseasePreventionPage />,
    visible: true
  },
  {
    name: '默契训练',
    path: '/behavior-training',
    element: <BehaviorTrainingPage />,
    visible: true
  },
  {
    name: '愈见知识库',
    path: '/knowledge-base',
    element: <KnowledgeBasePage />,
    visible: true
  },
  {
    name: 'TailRoom Spirit',
    path: '/spirit',
    element: <AIAssistantPage />,
    visible: true
  },
  {
    name: '生命档案',
    path: '/pet-profile',
    element: <PetProfilePage />,
    visible: true
  },
  {
    name: '愈见社区',
    path: '/pet-community',
    element: <PetCommunityPage />,
    visible: true
  },
  {
    name: '愈见救助',
    path: '/stray-cat-rescue',
    element: <StrayCatRescuePage />,
    visible: true
  }
];

export default routes;