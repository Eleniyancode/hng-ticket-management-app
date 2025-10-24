import Login from "./authenticationPage/Login";
import GetStarted from "./authenticationPage/GetStarted";
import ToastNotification from "./authenticationPage/TaostNotification";
export default function AuthenticationPage() {
  return (
    <>
      <div
        class="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden"
        style="font-family: Manrope, 'Noto Sans', sans-serif"
      >
        <Login />
        <GetStarted />
        <ToastNotification />
      </div>
    </>
  );
}
