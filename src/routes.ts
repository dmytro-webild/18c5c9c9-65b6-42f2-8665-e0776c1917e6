export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/projects', label: 'Projects', pageFile: 'ProjectsPage' },
  { path: '/inquiry', label: 'Inquiry', pageFile: 'InquiryPage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
];
