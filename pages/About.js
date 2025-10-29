import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/layout';

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About</title>
      </Head>
      <h1>About</h1>
      <p>direct file after main index</p>
    </Layout>
  );
}