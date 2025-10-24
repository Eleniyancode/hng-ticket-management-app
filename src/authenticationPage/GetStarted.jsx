export default function GetStarted() {
  return (
    <>
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
        <div className="flex flex-col gap-3 mb-6">
          <p className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
            Sign Up
          </p>
          <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">
            Create a new account
          </p>
        </div>
        <form className="flex flex-col gap-4">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
              Full Name
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal"
              placeholder="Enter your full name"
              value=""
            />
          </label>
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
              Email
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal"
              placeholder="Enter your email"
              value=""
            />
          </label>
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
              Password
            </p>
            <div className="relative">
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal"
                placeholder="Enter your password"
                type="password"
                value=""
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-600 rounded-full">
                <div className="h-1 bg-yellow-500 rounded-full w-2/3"></div>
              </div>
              <p className="text-sm text-yellow-500">Medium</p>
            </div>
          </label>
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
              Confirm Password
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal"
              placeholder="Confirm your password"
              type="password"
              value=""
            />
          </label>

          <div className="flex mt-6">
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">Sign Up</span>
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
