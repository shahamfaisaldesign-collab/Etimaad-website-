import Navigation from '../components/Navigation';

export default function ResourcesLayout({ children }) {
  return (
    <>
      <Navigation />
      {children}
    </>
  );
}
