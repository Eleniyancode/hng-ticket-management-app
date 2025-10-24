export default function Login() {
  return (
    <>
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
        <div className="flex flex-col gap-3 mb-6">
          <p className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
            Login
          </p>
          <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">
            Access your account
          </p>
        </div>
        <form className="flex flex-col gap-4">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
              Email
            </p>
            <div className="relative">
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal pr-12"
                placeholder="Enter your email"
                value="john.doe@example.com"
              />
              <span className="material-symbols-outlined absolute top-1/2 right-4 -translate-y-1/2 text-green-500">
                check_circle
              </span>
            </div>
          </label>
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
              Password
            </p>
            <div className="relative">
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-red-500 bg-white focus:border-red-500 h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal pr-12"
                placeholder="Enter your password"
                type="password"
                value=""
              />
              <span className="material-symbols-outlined absolute top-1/2 right-4 -translate-y-1/2 text-red-500">
                cancel
              </span>
            </div>
            <p className="text-red-500 text-sm mt-1">
              Invalid credentials. Please try again.
            </p>
          </label>
          <a
            className="text-sm font-medium text-primary hover:underline self-end"
            href="#"
          >
            Forgot Password?
          </a>

          <div className="flex mt-6">
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">Login</span>
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
