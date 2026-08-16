import Navigation from '../components/Navigation';

export default function DevelopersLayout({ children }) {
  return (
    <>
      <Navigation />
      {children}
    </>
  );
}
