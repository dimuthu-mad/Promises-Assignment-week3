//Part 1

const examResult = () => {
  return new Promise((resolve, reject) => {
    let result = Math.floor(Math.random() * 8);
    if (result > 4) {
      resolve(`Your score is ${result}, You passed the examination`);
    } else if (result === 6) {
      resolve(result);
    } else {
      reject(`Your score is ${result}, You Failed the examination`);
    }
  });
};

examResult()
  .then((message) => {
    if (message === 6) {
      let randomNo = Math.floor(Math.random() * 100);
      fetchAdviceById(randomNo);
    } else {
      fetchAdviceById(5);
    }
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });

//Part 2

type adviceResponse = {
  slip: {
    id: number;
    advice: string;
  };
};

const fetchAdviceById = (id: number) => {
  const promise: Promise<void> = fetch(
    `https://api.adviceslip.com/advice/${id}`,
  )
    .then((response: any) => {
      if (!response.ok) {
        throw new Error("Network response was not okay");
      }
      return response.json() as Promise<adviceResponse>;
    })
    .then((data: adviceResponse) => {
      const advice: string = data.slip.advice;
      console.log(advice);
    })
    .catch((error: unknown) => {
      console.error("Error fetching advice:", error);
    });
};

// fetchAdviceById(1);
