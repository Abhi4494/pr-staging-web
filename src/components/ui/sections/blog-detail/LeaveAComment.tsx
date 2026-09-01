import Btn from "../../common/Btn";

function LeaveAComment() {
  return (
    <>
      <div className="py-5 mb-[5px]">
        <div className="mb-5">
          <div className="text-black-1 font-medium text-lg mb-3">
            Leave a comment
          </div>
          <textarea
            name="comment"
            id="leave-comment"
            rows={6}
            placeholder="Comment"
            className="rounded-lg border border-gray-4 bg-white w-full p-4"
          ></textarea>
        </div>
        <form className="flex flex-col md:flex-row md:items-center gap-4">
          <label className="flex flex-col gap-1">
            Name
            <input
              type="text"
              placeholder="Full Name"
              className=" rounded-lg border border-gray-4  bg-gray-1 backdrop-blur-[2px] p-2"
              required
            />
          </label>
          <label className="flex flex-col gap-1">
            Email Id
            <input
              type="email"
              placeholder="User123@email.com"
              className=" rounded-lg border border-gray-4  bg-gray-1 backdrop-blur-[2px] p-2"
              required
            />
          </label>
          <Btn pressScale={0.97} className="p-[10px_24px] bg-purple-1 rounded-lg text-center text-white md:self-end">Comment</Btn>
        </form>
      </div>
    </>
  );
}

export default LeaveAComment;
