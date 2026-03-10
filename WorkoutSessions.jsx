import React from "react";

const WorkoutSessions = () => {
  const bootcamps = [
    {
      title: "HIIT Bootcamp",
      description:
        "High-intensity interval training to burn fat and build endurance. Perfect for all fitness levels.",
    },
    {
      title: "Strength Training",
      description:
        "Build muscle and strength with guided weight and resistance exercises.",
    },
    {
      title: "Yoga & Flexibility",
      description:
        "Improve flexibility, balance, and mental focus through structured yoga sessions.",
    },
    {
      title: "Cardio Blast",
      description:
        "Boost your stamina and heart health with fast-paced cardio routines.",
    },
  ];

  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>TOP WORKOUT SESSIONS</h1>
        <p>
          Join our top workout sessions to improve strength, endurance, and overall fitness. 
          Each session is guided by professional trainers.
        </p>
        <img src="/img5.jpg" alt="workout" />
      </div>

      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>
          Check out our featured bootcamps designed for all levels. Learn new exercises, 
          stay motivated, and get the results you want!
        </p>

        <div className="bootcamps">
          {bootcamps.map((camp, index) => (
            <div key={index}>
              <h4>{camp.title}</h4>
              <p>{camp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;