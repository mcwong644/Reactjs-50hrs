import UserStatus from "./components/UserStatus";
import Weather from "./components/Weather";
import Greeting from "./components/Greeting";

{
  /* https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0 */
}

const App = () => {
  return (
    <div>
      {/* <Weather />; */}
      <UserStatus loggedIn={true} isAdmin={true} />
      <Greeting timeOfDay="morn" />
    </div>
  );
};

export default App;
