import { useRouter } from "next/router";
import React from "react";

const Doc = () => {
  const router = useRouter();
  const { params = [] } = router.query;
  console.log(params);

  if (params.length === 2) {
    return (
      <>
 <h1>
        Viewing Doc for File `{params[0]}` and SubFile `{params[1]}`
      </h1>
      <p>file and subfile im ...params</p>
      </>
     
    );
  } else if (params.length === 1) {
    return (
      <>
   <h1>Viewing Doc for File `{params[0]}`</h1>
     <p>file im ...params</p>
      </>
 
    );
  }
  return (
    <div>
      <h1>Default Doc page</h1>
      <p>inside the ...params doc</p>
    </div>
  );
};

export default Doc;
