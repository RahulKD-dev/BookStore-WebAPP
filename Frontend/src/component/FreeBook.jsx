import Carousel from "../../ReactBits/Carousel";

const FreeBook = () => {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-20 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold font-serif text-center mb-3">Free Books</h1>
        <p className="border-2 border-green-800 w-1/4 mx-auto"></p>
      </div>
      <Carousel autoplay autoplayDelay={2000} pauseOnHover loop />
    </div>
  );
};

export default FreeBook;
