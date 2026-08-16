import Navigation from '../components/Navigation';

export default function PlatformLayout({ children }) {
  return (
    <>
      <Navigation />
      {children}
    </>
  );
}
