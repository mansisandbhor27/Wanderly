import {
  useEffect,
  useState
} from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import axios from "axios";

ChartJS.register(ArcElement, Tooltip, Legend);

function Budget() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
const savedTrip = JSON.parse(
  localStorage.getItem(
    "plannedTrip"
  )
);
const plannedStay =
  savedTrip?.stayBudget || 0;

const plannedFood =
  savedTrip?.foodBudget || 0;

const plannedTransport =
  savedTrip?.transportBudget || 0;

const plannedActivities =
  savedTrip?.activityBudget || 0;
const [trips] = useState([

  {
    name:
      savedTrip?.name ||
      "Goa Trip",

    budgetType: "medium",
  },

  {
    name: "Manali Trip",
    budgetType: "luxury",
  },

]);

const [selectedTrip, setSelectedTrip] =
  useState(
    savedTrip?.name ||
    "Goa Trip"
  );
  const [newTrip, setNewTrip] =
  useState("");
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {

  fetchExpenses();

}, []);

const fetchExpenses =
async () => {

  try {

    const user =
    JSON.parse(

      localStorage.getItem(
        "user"
      )

    );

    const token =
    localStorage.getItem(
      "token"
    );

    const response =
    await axios.get(

      `http://localhost:5000/api/expenses/${user.email}`,

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    setExpenses(
      response.data
    );

  } catch (error) {

    console.log(error);

  }

};

  const addTrip = () => {

  if (!newTrip.trim()) return;

  trips.push({
    name: newTrip,
    budgetType: "medium",
  });

  setSelectedTrip(newTrip);

  setNewTrip("");

};
 const activeTrip = trips.find(
  (trip) =>
    trip.name === selectedTrip
);

const budgetType =
  activeTrip?.budgetType || "medium";

const budgetModes = {

  low: {
    stay: 4000,
    food: 2000,
    transport: 3000,
    activities: 1500,
  },

  medium: {
    stay: 9000,
    food: 5000,
    transport: 6000,
    activities: 4000,
  },

  luxury: {
    stay: 25000,
    food: 12000,
    transport: 15000,
    activities: 10000,
  },

};

const currentBudget =
  budgetModes[budgetType];

const totalBudget =

  savedTrip?.budget

    ? parseInt(
        savedTrip.budget.replace(
          /\D/g,
          ""
        )
      )

    : (

        currentBudget.stay +
        currentBudget.food +
        currentBudget.transport +
        currentBudget.activities

      );

  // Edit states
  const [editId, setEditId] = useState(null);
  const [editAmount, setEditAmount] = useState("");
  const [editCategory, setEditCategory] = useState("");
const [searchExpense, setSearchExpense] =
  useState("");
  // Add
const addExpense =
async () => {

  if (
    !amount ||
    !category
  ) return;

  try {

    const user =
    JSON.parse(

      localStorage.getItem(
        "user"
      )

    );

    const token =
    localStorage.getItem(
      "token"
    );

    await axios.post(

      "http://localhost:5000/api/expenses/add",

      {

        amount:
        Number(amount),

        category,

        trip:
        selectedTrip,

        userEmail:
        user.email

      },

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    fetchExpenses();

    setAmount("");

    setCategory("");

  } catch (error) {

    console.log(error);

  }

};

  // Delete
  const deleteExpense =
async (id) => {

  try {

    const token =
    localStorage.getItem(
      "token"
    );

    await axios.delete(

      `http://localhost:5000/api/expenses/${id}`,

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    fetchExpenses();

  } catch (error) {

    console.log(error);

  }

};

  // Start Edit
  const startEdit = (e) => {
    console.log(e);
    setEditId(e._id);
    setEditAmount(e.amount);
    setEditCategory(e.category);
  };

  // Update
  const updateExpense =
async () => {

  try {

    const token =
    localStorage.getItem(
      "token"
    );

    await axios.put(

      `http://localhost:5000/api/expenses/${editId}`,

      {

        amount:
        Number(editAmount),

        category:
        editCategory

      },

      {
        headers: {

          Authorization:
          `Bearer ${token}`

        }
      }

    );

    fetchExpenses();

    setEditId(null);

    setEditAmount("");

    setEditCategory("");

  } catch (error) {

    console.log(error);

  }

};

  // Chart data
  const dataMap = {};
  expenses

  .filter(
    (e) =>
      e.trip === selectedTrip
  )

  .forEach((e) => {
    dataMap[e.category] = (dataMap[e.category] || 0) + e.amount;
  });
const spentAmount =

  expenses

    .filter(
      (e) =>
        e.trip === selectedTrip
    )

    .reduce(
      (acc, curr) =>
        acc + curr.amount,

      0
    );

  expenses.reduce(
    (acc, curr) =>
      acc + curr.amount,

    0
  );

const remainingBudget =
  totalBudget - spentAmount;
  const budgetUsedPercent =

  (
    (spentAmount / totalBudget)
    * 100
  ).toFixed(0);
  let savingTip = "";

if (budgetUsedPercent > 80) {

  savingTip =
    "Reduce hotel expenses to save more money 😎";

}

if (budgetUsedPercent > 100) {

  savingTip =
    "Your budget exceeded. Try cheaper transport or stay 😭";

}
const topCategory =

  Object.keys(dataMap).length > 0

    ? Object.keys(dataMap).reduce(
        (a, b) =>

          dataMap[a] > dataMap[b]
            ? a
            : b
      )

    : "None";

const avgExpense =

  expenses.length > 0

    ? (
        spentAmount /
        expenses.length
      ).toFixed(0)

    : 0;
    const actualStay =
  expenses

    .filter(
      (e) =>
        e.trip === selectedTrip &&
        e.category === "Stay"
    )

    .reduce(
      (acc, curr) =>
        acc + curr.amount,

      0
    );

const actualFood =
  expenses

    .filter(
      (e) =>
        e.trip === selectedTrip &&
        e.category === "Food"
    )

    .reduce(
      (acc, curr) =>
        acc + curr.amount,

      0
    );

const actualTransport =
  expenses

    .filter(
      (e) =>
        e.trip === selectedTrip &&
        e.category === "Transport"
    )

    .reduce(
      (acc, curr) =>
        acc + curr.amount,

      0
    );

const actualActivities =
  expenses

    .filter(
      (e) =>
        e.trip === selectedTrip &&
        e.category === "Activities"
    )

    .reduce(
      (acc, curr) =>
        acc + curr.amount,

      0
    );
    const alerts = [];

if (
  actualStay > plannedStay
) {

  alerts.push(
    "🏨 Stay budget exceeded"
  );

}

if (
  actualFood > plannedFood
) {

  alerts.push(
    "🍔 Food budget exceeded"
  );

}

if (
  actualTransport >
  plannedTransport
) {

  alerts.push(
    "🚕 Transport budget exceeded"
  );

}

if (
  actualActivities >
  plannedActivities
) {

  alerts.push(
    "🎯 Activities budget exceeded"
  );

}
const insights = [];

if (
  actualFood < plannedFood
) {

  insights.push(

    `💡 You saved ₹${
      plannedFood -
      actualFood
    } on food`

  );

}

if (
  actualTransport <
  plannedTransport
) {

  insights.push(

    `🚕 Transport spending is under control`

  );

}

const highestSpending = Math.max(

  actualStay,

  actualFood,

  actualTransport,

  actualActivities

);

if (
  highestSpending ===
  actualStay
) {

  insights.push(

    "🔥 Most money spent on stay"

  );

}

if (
  highestSpending ===
  actualFood
) {

  insights.push(

    "🍔 Food is your highest expense"

  );

}
  const chartData = {
    labels: Object.keys(dataMap),
    datasets: [
      {
        data: Object.values(dataMap),
        backgroundColor: ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444"],
      },
    ],
  };

  return (
   <div className="
  min-h-screen
    pt-32
  bg-gradient-to-br
  from-[#d6d0c4]
  via-[#e7e2d7]
  to-[#cfc7b8]
  p-8
">
     <div className="mb-10 flex items-center justify-between">

  <div>

    <p className="
  mb-5
  inline-flex
  items-center
  gap-2
  rounded-full
bg-[#1f1f2e]
  px-5
  py-2
  text-sm
  font-medium
  tracking-wide
  text-purple-100
  backdrop-blur-xl
">

  ✨ Smart Travel Finance

</p>
<div className="
  absolute
  left-20
  top-24
  h-[180px]
  w-[180px]
  rounded-full
  bg-blue-400/20
  blur-3xl
"/>
  
{/* HERO SECTION */}
<div className="
  relative
  w-full
max-w-none
  overflow-hidden
  rounded-[40px]
  bg-gradient-to-r
  from-[#050816]
  via-[#0b1330]
  to-[#4f2ac3]
  px-14
  py-7
  text-white
  shadow-[0_30px_80px_rgba(0,0,0,0.18)]
">

  {/* GLOW */}
  <div className="
    absolute
    right-[-100px]
    top-[-100px]
    h-[300px]
    w-[300px]
    rounded-full
    bg-purple-500/20
    blur-3xl
  "/>

  <div className="
    absolute
    bottom-[-120px]
    left-[25%]
    h-[260px]
    w-[260px]
    rounded-full
    bg-blue-500/20
    blur-3xl
  "/>

  {/* CONTENT */}
<div className="
  relative
  z-10
  grid
  items-center
  gap-12
  lg:grid-cols-2
">
    {/* LEFT */}
  <div className="max-w-[650px]">

      <h1 className="
        mt-0
        text-5xl
        font-bold
        leading-tight
      ">

        Track Your Travel Expenses
        Like A

        <span className="text-purple-400">

          {" "}Premium{" "}

        </span>

        Finance App 😎🔥

      </h1>

      <p className="
        mt-6
        max-w-[550px]
        text-xl
        leading-relaxed
        text-gray-300
      ">

        Monitor spending, analyze
        categories and optimize
        your travel budget in
        real time.

      </p>

      {/* TAGS */}
      <div className="
        mt-8
        flex
        gap-4
      ">

        <div className="
          rounded-full
          bg-white/10
          px-5
          py-3
          backdrop-blur-xl
        ">

          📊 Smart Analytics

        </div>

        <div className="
          rounded-full
          bg-white/10
          px-5
          py-3
          backdrop-blur-xl
        ">

          💳 Live Tracking

        </div>

        <div className="
          rounded-full
          bg-white/10
          px-5
          py-3
          backdrop-blur-xl
        ">

          ✨ AI Insights

        </div>

      </div>
</div>
    {/* RIGHT */}
    <div className="
      relative
      flex
      items-center
      justify-center
    ">

      <div className="
        absolute
        h-[380px]
        w-[380px]
        rounded-full
        bg-purple-500/20
        blur-3xl
      "/>

   <img
  src="https://cdn-icons-png.flaticon.com/512/3062/3062634.png"

  alt="finance illustration"

  className="
    relative
    z-10
    w-[210px]
    drop-shadow-2xl
  "
/>

    </div>

  </div>

</div>
  </div>
</div>
<div className="
  mb-10
  flex
  flex-wrap
  items-center
  gap-4
  rounded-full
  bg-white/60
  px-5
  py-4
  shadow-[0_20px_50px_rgba(0,0,0,0.08)]
  backdrop-blur-2xl
">
  <div className="
  rounded-full
  bg-[#1f1f2e]
  px-6
  py-4
  text-lg
  font-semibold
  text-white
">

  🌍 Active Trip

</div>

<select
  value={selectedTrip}

  onChange={(e) =>
    setSelectedTrip(e.target.value)
  }

  className="
    rounded-full
    bg-white
    px-6
    py-4
    text-lg
    font-semibold
    shadow
    outline-none
    cursor-pointer
  "
>

  {trips.map((trip) => (

    <option
         key={trip.name}
      value={trip.name}
    >

    {trip.name}

    </option>

  ))}

</select>
<div className="flex items-center gap-3">

  <input
    type="text"
    placeholder="Add New Trip"
    value={newTrip}
    onChange={(e) =>
      setNewTrip(e.target.value)
    }

    className="
      rounded-full
      bg-white
      px-5
      py-4
      text-lg
      shadow
      outline-none
    "
  />

  <button
    onClick={addTrip}

    className="
      rounded-full
      bg-gradient-to-r
      from-blue-500
      to-cyan-400
      px-6
      py-4
      font-semibold
      text-white
      shadow-lg
    "
  >

    + Add

  </button>

</div>
</div>
      {/* Input */}
      <div className="
  mb-6
  rounded-[35px]
  border
  border-white/40
  bg-white/80
  p-6
  shadow-[0_20px_60px_rgba(0,0,0,0.12)]
  backdrop-blur-xl
  hover:scale-[1.03]
hover:shadow-[0_30px_70px_rgba(0,0,0,0.14)]
">
      <div className="
  mb-10
  flex
  flex-wrap
  items-center
  gap-4
  rounded-[32px]
  border
  border-white/40
  bg-white/60
  p-5
  shadow-[0_20px_50px_rgba(0,0,0,0.08)]
  backdrop-blur-2xl
">

  <input
    type="number"
    placeholder="Enter amount..."

    className="
      flex-1
      min-w-[220px]
      rounded-2xl
      border-none
      bg-white/80
      px-5
      py-4
      text-lg
      outline-none
      shadow-inner
    "

    value={amount}
    onChange={(e) => setAmount(e.target.value)}
  />
  <select
    className="
      rounded-2xl
      bg-white/80
      px-5
      py-4
      text-lg
      outline-none
      shadow-inner
    "

    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >

    <option value="">Select Category</option>
    <option value="Food">Food</option>
    <option value="Transport">Transport</option>
    <option value="Stay">Stay</option>
    <option value="Shopping">Shopping</option>

  </select>

  <button
    onClick={addExpense}

    className="
      rounded-2xl
      bg-gradient-to-r
      from-blue-600
      to-cyan-500
      px-8
      py-4
      text-lg
      font-semibold
      text-white
      shadow-[0_15px_30px_rgba(59,130,246,0.35)]
      transition-all
      duration-300
      hover:scale-105
    "
  >

    + Add Expense

  </button>

</div>
      </div>
<div className="
  mb-10
  grid
  gap-6
  md:grid-cols-3
">

  <div className="
  rounded-[30px]
  border
  border-white/40
  bg-white/65
  p-7
  shadow-[0_20px_50px_rgba(0,0,0,0.08)]
  backdrop-blur-2xl
  transition-all
  duration-300
  hover:-translate-y-1
">

    <p className="text-gray-400">
      Total Budget
    </p>

   <h2 className="
  mt-3
  text-5xl
  font-bold
  tracking-tight
">
      ₹{totalBudget}

    </h2>

  </div>

  <div className="
  rounded-[30px]
  border
  border-white/40
  bg-white/65
  p-7
  shadow-[0_20px_50px_rgba(0,0,0,0.08)]
  backdrop-blur-2xl
  transition-all
  duration-300
  hover:-translate-y-1
">

    <p className="text-gray-400">
      Spent
    </p>

   <h2 className="
  mt-3
  text-5xl
  font-bold
  tracking-tight
">

      ₹{spentAmount}

    </h2>

  </div>

  <div className="
  rounded-[30px]
  border
  border-white/40
  bg-white/65
  p-7
  shadow-[0_20px_50px_rgba(0,0,0,0.08)]
  backdrop-blur-2xl
  transition-all
  duration-300
  hover:-translate-y-1
">

    <p className="text-gray-400">
      Remaining
    </p>

    <h2 className={`
      mt-3
      text-5xl
      font-bold
       tracking-tight

      ${
        remainingBudget > 0

          ? "text-green-500"

          : "text-red-500"
      }
    `}>

      ₹{remainingBudget}

    </h2>

  </div>

</div>
<div className={`
  mb-8
  rounded-[30px]
  p-5
  shadow
  text-white

  ${
    budgetUsedPercent > 100

      ? "bg-red-500"

      : budgetUsedPercent > 80

      ? "bg-yellow-500"

      : "bg-green-500"
  }
`}>

  <h2 className="text-2xl font-bold">

    {budgetUsedPercent > 100

      ? "🚨 Budget exceeded"

      : budgetUsedPercent > 80

      ? "⚠️ You are close to your budget"

      : "✅ Budget is healthy"}

  </h2>

  <p className="mt-2 text-lg">

    {budgetUsedPercent}% of your
    total budget used

  </p>
  {savingTip && (

  <div className="
    mt-4
    rounded-2xl
    bg-white/20
    p-4
    backdrop-blur
  ">

    <p className="text-lg font-medium">

      💡 {savingTip}

    </p>

  </div>

)}
<div className="
  mt-4
  h-4
  overflow-hidden
  rounded-full
  bg-white/30
">

  <div

    className="
      h-full
      rounded-full
      bg-white
      transition-all
      duration-700
    "

    style={{
      width: `${Math.min(
        budgetUsedPercent,
        100
      )}%`,
    }}

  />

</div>
</div>
      {/* Chart */}
      <div className="mb-8 flex gap-6">

  <div className="
  bg-white/80
  backdrop-blur-xl
  p-8
  rounded-[35px]
  w-80
  shadow-[0_20px_60px_rgba(0,0,0,0.12)]
  border
  border-white/40
">

    {expenses.filter(
  (e) =>
    e.trip === selectedTrip
).length > 0

      ? <Pie data={chartData} />

     : (

  <div className="
    flex
    h-[250px]
   items-center justify-between gap-16
    rounded-[30px]
    bg-white/70
    text-center
    text-2xl
    font-semibold
    text-gray-500
  ">

    📊 No expense data yet

  </div>

)}

  </div>

  <div className="
    flex
    flex-col
    gap-5
    flex-1
  ">

    <div className="
      rounded-[30px]
border
border-white/40
bg-white/70
p-7
shadow-[0_20px_50px_rgba(0,0,0,0.08)]
backdrop-blur-2xl
transition-all
duration-300
hover:-translate-y-1
    ">

      <p className="text-gray-400">
        🔥 Top Category
      </p>

      <h2 className="
        mt-2
        text-4xl
        font-bold
      ">

        {topCategory}

      </h2>

    </div>

    <div className="
      rounded-[30px]
border
border-white/40
bg-white/70
p-7
shadow-[0_20px_50px_rgba(0,0,0,0.08)]
backdrop-blur-2xl
transition-all
duration-300
hover:-translate-y-1
    ">

      <p className="text-gray-400">
        🧾 Transactions
      </p>

      <h2 className="
        mt-2
        text-4xl
        font-bold
      ">

     {
  expenses.filter(
    (e) =>
      e.trip === selectedTrip
  ).length
}

      </h2>

    </div>

    <div className="
      rounded-[30px]
border
border-white/40
bg-white/70
p-7
shadow-[0_20px_50px_rgba(0,0,0,0.08)]
backdrop-blur-2xl
transition-all
duration-300
hover:-translate-y-1
    ">

      <p className="text-gray-400">
        💸 Avg Expense
      </p>

      <h2 className="
        mt-2
        text-4xl
        font-bold
      ">

        ₹{avgExpense}

      </h2>

    </div>

  </div>

</div>
<div className="
  mb-10
  grid
  gap-6
  lg:grid-cols-2
">

  {/* ALERTS */}

  {
    alerts.length > 0 && (

      <div className="
        rounded-[32px]
        border
        border-red-200
        bg-red-50
        p-7
        shadow-lg
        transition-all
duration-300
hover:-translate-y-1
      ">

        <div className="
          mb-5
          flex
          items-center
          justify-between
        ">

          <h2 className="
            text-3xl
            font-bold
            text-red-500
          ">

            🚨 Smart Budget Alerts

          </h2>

          <div className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-red-500
            text-xl
            font-bold
            text-white
          ">

            {alerts.length}

          </div>

        </div>

        <div className="
          flex
          flex-col
          gap-4
        ">

          {

            alerts.map(

              (alert, index) => (

                <div

                  key={index}

                  className="
                    flex
                    items-center
                    justify-between
                    rounded-2xl
                    bg-red-100
                    px-5
                    py-4
                    text-lg
                    font-medium
                    text-gray-800
                  "
                >

                  <span>
                    {alert}
                  </span>

                  <span className="
                    text-2xl
                    text-red-500
                  ">
                    ›
                  </span>

                </div>

              )

            )

          }

        </div>

      </div>

    )
  }

  {/* INSIGHTS */}

  {
    insights.length > 0 && (

      <div className="
        rounded-[32px]
        border
        border-green-200
        bg-green-50
        p-7
        shadow-lg
        transition-all
duration-300
hover:-translate-y-1
      ">

        <div className="
          mb-5
          flex
          items-center
          justify-between
        ">

          <h2 className="
            text-3xl
            font-bold
            text-green-700
          ">

            ✨ Smart AI Insights

          </h2>

          <div className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-green-700
            text-xl
            font-bold
            text-white
          ">

            {insights.length}

          </div>

        </div>

        <div className="
          flex
          flex-col
          gap-4
        ">

          {

            insights.map(

              (insight, index) => (

                <div

                  key={index}

                  className="
                    flex
                    items-center
                    justify-between
                    rounded-2xl
                    bg-green-100
                    px-5
                    py-4
                    text-lg
                    font-medium
                    text-gray-800
                  "
                >

                  <span>
                    {insight}
                  </span>

                  <span className="
                    text-2xl
                    text-green-700
                  ">
                    ›
                  </span>

                </div>

              )

            )

          }

        </div>

      </div>

    )
  }

</div>

<div className="mb-6">
<div className="
  mb-10
  rounded-[35px]
  bg-white/80
  p-8
  shadow-[0_20px_60px_rgba(0,0,0,0.08)]
">

  <h2 className="
    mb-8
    text-3xl
    font-bold
  ">

    📊 Planned vs Actual

  </h2>

  <div className="space-y-5">

    <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      bg-[#f7f4ee]
      p-5
    ">

      <p className="font-semibold">
        🏨 Stay
      </p>

      <div className="flex gap-10">

        <p>
          Planned:
          ₹{plannedStay}
        </p>

        <p className="font-bold text-red-500">
          Actual:
          ₹{actualStay}
        </p>

      </div>

    </div>

    <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      bg-[#f7f4ee]
      p-5
    ">

      <p className="font-semibold">
        🍔 Food
      </p>

      <div className="flex gap-10">

        <p>
          Planned:
          ₹{plannedFood}
        </p>

        <p className="font-bold text-red-500">
          Actual:
          ₹{actualFood}
        </p>

      </div>

    </div>

    <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      bg-[#f7f4ee]
      p-5
    ">

      <p className="font-semibold">
        🚕 Transport
      </p>

      <div className="flex gap-10">

        <p>
          Planned:
          ₹{plannedTransport}
        </p>

        <p className="font-bold text-red-500">
          Actual:
          ₹{actualTransport}
        </p>

      </div>

    </div>

    <div className="
      flex
      items-center
      justify-between
      rounded-2xl
      bg-[#f7f4ee]
      p-5
    ">

      <p className="font-semibold">
        🎯 Activities
      </p>

      <div className="flex gap-10">

        <p>
          Planned:
          ₹{plannedActivities}
        </p>

        <p className="font-bold text-red-500">
          Actual:
          ₹{actualActivities}
        </p>

      </div>

    </div>

  </div>

</div>

<p className="
  mb-3
  text-lg
  font-semibold
  text-gray-700
">

  🔍 Search Transactions

</p>
  <input
    type="text"

    placeholder="Search expenses..."

    value={searchExpense}

    onChange={(e) =>
      setSearchExpense(e.target.value)
    }

 className="
  w-full
  rounded-[28px]
  border
  border-white/40
  bg-white/70
  px-6
  py-5
  text-lg
  shadow-[0_15px_40px_rgba(0,0,0,0.08)]
  backdrop-blur-2xl
  outline-none
  transition-all
  duration-300
  focus:scale-[1.01]
  focus:bg-white
"
  />

</div>
      {/* List */}
      <div className="mt-6">
       {expenses

  .filter(
    (e) =>
      e.trip === selectedTrip
  )

  .filter((e) =>

    e.category
      .toLowerCase()
      .includes(
        searchExpense.toLowerCase()
      )

  )

  .map((e, index) => (
          <div
  key={e._id || index}

  className="
  group
  relative
  mb-5
  overflow-hidden
  rounded-[32px]
  border
  border-white/40
  bg-white/75
  p-6
  shadow-[0_25px_60px_rgba(0,0,0,0.10)]
  backdrop-blur-2xl
  transition-all
  duration-500
  hover:-translate-y-2
  hover:shadow-[0_35px_80px_rgba(0,0,0,0.16)]
"
>

           {editId === e._id ? (
              <div className="flex gap-2">
                <input
                  value={editAmount}
                  onChange={(ev) => setEditAmount(ev.target.value)}
                  className="border p-1"
                />

                <select

  value={editCategory}

  onChange={(ev) =>
    setEditCategory(ev.target.value)
  }

  className="
    border
    p-1
    rounded
  "
>

  <option value="Stay">
    Stay
  </option>

  <option value="Food">
    Food
  </option>

  <option value="Transport">
    Transport
  </option>

  <option value="Activities">
    Activities
  </option>

  <option value="Shopping">
    Shopping
  </option>

</select>

                <button
                  onClick={updateExpense}
                  className="bg-green-500 text-white px-2"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex justify-between items-center">
               <div className="flex items-center gap-4">

  <div className="
  flex
  h-16
  w-16
  items-center
  justify-center
  rounded-[22px]
  bg-gradient-to-br
  from-[#4f46e5]
  via-[#7c3aed]
  to-[#06b6d4]
  text-3xl
  text-white
  shadow-lg
"
>

    {
      e.category === "Food"
        ? "🍔"

      : e.category === "Transport"
        ? "🚕"

      : e.category === "Stay"
        ? "🏨"

      : e.category === "Shopping"
        ? "🛍️"

      : "💸"
    }

  </div>

  <div>

    <p className="
      text-xl
      font-semibold
      text-gray-800
    ">

     {e.category} • {e.trip}

    </p>

    <p className="
      mt-1
      text-sm
      text-gray-400
    ">

      🕒 {new Date(e.date).toLocaleString()}

    </p>

  </div>

</div>
<p className="
  text-2xl
  font-bold
  text-red-500
">

  - ₹{e.amount}

</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(e)}
                   className="
  rounded-xl
  bg-gradient-to-r
  from-blue-600
  to-cyan-500
  px-4
  py-2
  font-medium
  text-white
  shadow-lg
  transition-all
  hover:scale-105
"
                  >
                    Edit
                  </button>

                  <button
                   onClick={() => deleteExpense(e._id)}
                    className="
  rounded-xl
  bg-gradient-to-r
  from-red-500
  to-pink-500
  px-4
  py-2
  font-medium
  text-white
  shadow-lg
  transition-all
  hover:scale-105
"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}

export default Budget;