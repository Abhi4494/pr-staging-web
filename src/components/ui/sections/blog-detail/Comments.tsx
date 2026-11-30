import React from "react";

export type Comment = {
  id: string;
  author: string;
  date: string;
  content: string;
};

type Props = {
  comment?: Comment[] ;
};

function Comments({ comment }: Props) {
  return (
    <>
      <div className="border-b border-gray-4 pb-4 mb-[25px] space-y-4"> 
        <div className="text-black-1 font-medium text-lg">
            COMMENTS ({comment ? comment.length : 0})
        </div>
        {/* Comments componet */}
      </div>
    </>
  );
}

export default Comments;
