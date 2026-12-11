
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

const COLORS = ["#6366f1", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6"];

function Analytics({ transactions }) {
  const categoryData = Object.values(
    transactions
      .filter((item) => item.type === "expense")
      .reduce((result, item) => {
        result[item.category] = result[item.category] || {
          name: item.category,
          value: 0
        };
        result[item.category].value += Number(item.amount);
        return result;
      }, {})
  );

  const monthlyData = {};

  transactions.forEach((item) => {
    const date = new Date(item.date);
    const month = date.toLocaleString("en-IN", { month: "short" });

    if (!monthlyData[month]) {
      monthlyData[month] = {
        month,
        income: 0,
        expense: 0
      };
    }

    monthlyData[month][item.type] += Number(item.amount);
  });

  const chartData = Object.values(monthlyData);

  return (
    <div className="analytics-section">
      <h2>Expense Analytics</h2>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Income vs Expense</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#14b8a6" radius={[5, 5, 0, 0]} />
              <Bar dataKey="expense" fill="#ef4444" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-card">
          <h3>Category-wise Expenses</h3>

          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>No expense data available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Analytics;
