import { Button } from '@nextui-org/react';
import { Link } from 'react-router-dom';

function HeroSection() {
  return (
    <div className="text-center px-8 py-10 mx-auto max-w-4xl flex flex-col items-center gap-8 ">
      <h1 className="text-5xl font-bold">
        Search, Post, and Apply <br /> for Everyday{" "}
        <span className="text-primary">jobs</span> Near You
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl">
        Jobberoo makes finding and posting everyday tasks as easy as scrolling
        your feed. Whether you’re looking for help or offering your skills, our
        local-first platform connects real people for real jobs fast, simple,
        and hassle-free.
      </p>
      <div>
        <Button as={Link} href="register" color="primary" size="lg">
          Sign Up for Free
        </Button>
        <Button as={Link} href="login" size="lg" className="ml-4">
          Log In to Get Started
        </Button>
      </div>
    </div>
  );
}

export default HeroSection
