import Head from 'next/head';
// import Link from 'next/link';
import Layout from '../../components/layout';

export default function posts() {
  return (
    <Layout>
      <Head>
        <title> Index Post</title>
      </Head>
      <h1>Index Post folder Page</h1>
      <p>this is basic post page</p>
    </Layout>
  );
}