import { Input } from "@nextui-org/input";
import { Button } from "@nextui-org/react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import Password from "../../../components/main/Password";
import { useState } from "react";
import { toast } from "react-toastify";
import { toastConfig } from "../../../utils/configs.js";
import { globalVariant } from "../../../utils/constants.js";
import authService from "../../../service/authService";
function RegisterPage() {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setCpassword] = useState("");
  const [btnLoandig, setBtnLoading] = useState(false);
  const navigate = useNavigate();

  const register = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBtnLoading(true);
    authService
      .register({
        fname,
        lname,
        email,
        password,
      })
      .then((res) => {
        toast.success(res.data.message, toastConfig);
        navigate("/login");
      })
      .catch((err) => {
        toast.error(err.response.data.message, toastConfig);
      })
      .finally(() => {
        setBtnLoading(false);
      });
  };
  return (
    <section className="flex justify-center items-center">
      <div className="w-[400px] mt-16 font-poppins flex flex-col gap-3">
        <h1 className="text-2xl font-medium text-center">Get started now</h1>
        <form onSubmit={register} className="flex flex-col gap-3">
          <div className="flex gap-3">
            <Input
              value={fname}
              onChange={(e) => setFname(e.target.value)}
              isRequired
              label="First name"
              variant={globalVariant}
            />
            <Input
              value={lname}
              onChange={(e) => setLname(e.target.value)}
              isRequired
              label="Last name"
              variant={globalVariant}
            />
          </div>
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            isRequired
            label="Email"
            type="email"
            variant={globalVariant}
          />
          <Password lable="Password" value={password} setState={setPassword} />
          <Password
            lable="Confirm password"
            value={cpassword}
            setState={setCpassword}
            validate={(t: string) =>
              password != t ? "Password does not match" : true
            }
          />
          <Button
            isLoading={btnLoandig}
            type="submit"
            size="lg"
            color="primary"
          >
            Sign up
          </Button>
        </form>
        <div className="flex items-center gap-3">
          <div className="w-full border "></div>
          <p className="text-center text-sm text-gray-500">or</p>
          <div className="w-full border "></div>
        </div>
        <Link to={import.meta.env.VITE_SERVER_URL + "/auth/google"}>
          <Button startContent={<FcGoogle />} size="lg" className="w-full">
            Sign up with Google
          </Button>
        </Link>

        <p className="text-center text-xs">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500">
            Sign in now
          </Link>
        </p>
      </div>
    </section>
  );
}

export default RegisterPage;
