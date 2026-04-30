import './globals.css';

export const metadata = {
  title: 'Election Assistant',
  description: 'Interactive guide to help users understand the election process, timelines, and steps.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-primary text-primary">
        {children}
      </body>
    </html>
  );
}
