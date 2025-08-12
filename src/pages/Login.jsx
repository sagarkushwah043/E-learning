import { useState } from "react";
import { useDispatch } from "react-redux";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRegisterUserMutation, useLoginUserMutation } from "@/features/api/authApi";
import { userLoggedIn } from "@/features/authSlice";

export default function Login() {
  const dispatch = useDispatch();

  const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const [registerUser, { error: registerError, isLoading: registerIsLoading, isSuccess: registerIsSuccess }] = useRegisterUserMutation();
  const [loginUser, { error: loginError, isLoading: loginIsLoading, isSuccess: loginIsSuccess }] = useLoginUserMutation();

  const handleSignupChange = (e) => setSignupData({ ...signupData, [e.target.name]: e.target.value });
  const handleLoginChange = (e) => setLoginData({ ...loginData, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser(signupData).unwrap();
      dispatch(userLoggedIn({ user: res.user }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(loginData).unwrap();
      dispatch(userLoggedIn({ user: res.user }));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      <Tabs
        defaultValue="Login"
        className="w-full max-w-md bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-800"
      >
        <TabsList className="grid w-full grid-cols-2 rounded-lg bg-gray-100 dark:bg-gray-800 p-1">
          <TabsTrigger
            value="Signup"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white rounded-lg transition-all font-semibold"
          >
            Signup
          </TabsTrigger>
          <TabsTrigger
            value="Login"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-500 data-[state=active]:text-white rounded-lg transition-all font-semibold"
          >
            Login
          </TabsTrigger>
        </TabsList>

        {/* Signup */}
        <TabsContent value="Signup">
          <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-lg border border-gray-200 dark:border-gray-700">
            <form onSubmit={handleSignup}>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  Create Account
                </CardTitle>
                <CardDescription className="text-gray-500 dark:text-gray-400">
                  Join us and start your learning journey!
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5">
                <div className="grid gap-2">
                  <Label>Name</Label>
                  <Input name="name" type="text" placeholder="John Doe" value={signupData.name} onChange={handleSignupChange} required />
                </div>
                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input name="email" type="email" placeholder="john@example.com" value={signupData.email} onChange={handleSignupChange} required />
                </div>
                <div className="grid gap-2">
                  <Label>Password</Label>
                  <Input name="password" type="password" placeholder="••••••" value={signupData.password} onChange={handleSignupChange} required />
                </div>
                {registerError && <p className="text-red-500 text-sm">Signup failed</p>}
                {registerIsSuccess && <p className="text-green-500 text-sm">Signup successful!</p>}
              </CardContent>
              <CardFooter>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
                  disabled={registerIsLoading}
                >
                  {registerIsLoading ? "Signing up..." : "Signup"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        {/* Login */}
        <TabsContent value="Login">
          <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-lg border border-gray-200 dark:border-gray-700">
            <form onSubmit={handleLogin}>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  Welcome Back
                </CardTitle>
                <CardDescription className="text-gray-500 dark:text-gray-400">
                  Login to continue learning
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5">
                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input name="email" type="email" placeholder="john@example.com" value={loginData.email} onChange={handleLoginChange} required />
                </div>
                <div className="grid gap-2">
                  <Label>Password</Label>
                  <Input name="password" type="password" placeholder="••••••" value={loginData.password} onChange={handleLoginChange} required />
                </div>
                {loginError && <p className="text-red-500 text-sm">Login failed</p>}
                {loginIsSuccess && <p className="text-green-500 text-sm">Login successful!</p>}
              </CardContent>
              <CardFooter>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                  disabled={loginIsLoading}
                >
                  {loginIsLoading ? "Logging in..." : "Login"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
