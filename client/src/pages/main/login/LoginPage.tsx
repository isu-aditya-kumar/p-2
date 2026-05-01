import { Input } from "@nextui-org/input";
import { Button, Switch } from "@nextui-org/react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import Password from "../../../components/main/Password";
import { useContext, useState } from "react";
import authService from "../../../service/authService";
import { toast } from "react-toastify";
import { toastConfig } from "../../../utils/configs";
import { UserContext } from "../../../context/userContext";
import { globalVariant } from "../../../utils/constants";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const { setUserInfo } = useContext(UserContext);
  const navigate = useNavigate();
  const login = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBtnLoading(true);
    authService
      .login({ email, password, remember })
      .then((res) => {
        setUserInfo!(res.data.user);
        toast.success("Login successful", toastConfig);
        navigate("/");
      })
      .catch((err) => {
        toast.warning(err.response.data.message, toastConfig);
      })
      .finally(() => setBtnLoading(false));
  };
  return (
    <section className="flex justify-center items-center">
      <div className="w-[400px] mt-16 font-poppins flex flex-col gap-3">
        <h1 className="text-2xl font-medium text-center">
          Log in to your account
        </h1>
        <form onSubmit={login} className="flex flex-col gap-3">
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            isRequired
            label="Email"
            type="email"
            variant={globalVariant}
          />
          <Password lable="Password" value={password} setState={setPassword} />
          <div className="flex justify-between items-center">
            <Switch isSelected={remember} onValueChange={setRemember} size="sm">
              Remember me
            </Switch>
            <Link className="text-blue-500 text-sm" to="#">
              Forget password?
            </Link>
          </div>
          <Button
            isLoading={btnLoading}
            type="submit"
            size="lg"
            color="primary"
          >
            Log in
          </Button>
        </form>
        <div className="flex items-center gap-3">
          <div className="w-full border "></div>
          <p className="text-center text-sm text-gray-500">or</p>
          <div className="w-full border "></div>
        </div>
        <Link to={import.meta.env.VITE_SERVER_URL + "/auth/google"}>
          <Button startContent={<FcGoogle />} size="lg" className="w-full">
            Log in with Google
          </Button>
        </Link>

        <p className="text-center text-xs">
          Dont have an account?{" "}
          <Link to="/register" className="text-blue-500">
            Sign up now
          </Link>
        </p>
      </div>
    </section>
  );
}

export default LoginPage;
