import Navigation from '../components/Navigation';

export default function SolutionsLayout({ children }) {
  return (
    <>
      <Navigation />
      {children}
    </>
  );
}
