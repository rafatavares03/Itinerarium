import LoginForm from "../components/auth/loginForm";

export default function LoginPage() {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="w-lg rounded-md overflow-hidden">
        <LoginForm/>
      </div>
    </div>
  );
}