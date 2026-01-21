import Title from "@/components/Title";
import React from "react";

const TutorialPage = async ({ params }) => {
  const { slug } = await params;
  const [technology, topic, , page_no, subject] = slug || [];
  // const result=await params;
  //   console.log(result)
  return (
    <div className="p-6">
      <Title>{technology} Tutorials</Title>

      <h2 className="text-xl font-semibold">{topic}</h2>

      <div className="flex justify-between mt-4">
        <h3 className="font-bold">{subject}</h3>
        <p>Page : {page_no}</p>
      </div>

      <p className="mt-6 text-gray-600">This is tutorials page</p>
    </div>
  );
};

export default TutorialPage;
// d
