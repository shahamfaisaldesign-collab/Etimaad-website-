import Navigation from '../components/Navigation';

export default function CompanyLayout({ children }) {
  return (
    <>
      <Navigation />
      {children}
    </>
  );
}
