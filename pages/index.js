import Head from 'next/head';
import styles from '../styles/Home.module.css';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Home() {

  const render = useRouter();

  const handleClick=()=>{
    alert("console products");
render.push('/product')
  }
  return (
    <div className={styles.container}>
      <Head>
        <title>file based routing</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
      <h1>Try to Find file based routing.</h1>
      <h2>
        <Link href="/posts/first-post">Go to first-post</Link>
      </h2>
      <h2> 
        <Link href="/About">About</Link>
      </h2>
      <h2>
        <Link href="/posts">Posts folder basic file</Link>
      </h2>
      <h2>
        <Link href="/product">Products</Link>
      </h2>
      <button onClick={handleClick}>Go to Products</button>
      </main>
    </div>
  );
}
