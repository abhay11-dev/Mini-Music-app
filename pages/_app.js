import { useEffect } from 'react';
import Head from 'next/head';
import { ThemeProvider } from '../components/ThemeProvider';
import Layout from '../components/Layout';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    // Import Bootstrap JavaScript
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  // Check if the page should use layout (exclude login page)
  const useLayout = Component.getLayout !== false;

  const PageComponent = useLayout ? (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  ) : (
    <Component {...pageProps} />
  );

  return (
    <ThemeProvider>
      <Head>
        <title>Music Distribution Dashboard</title>
        <meta name="description" content="Professional music distribution platform" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link 
          rel="stylesheet" 
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css"
        />
      </Head>
      {PageComponent}
    </ThemeProvider>
  );
}