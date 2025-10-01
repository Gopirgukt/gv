import {PureComponent} from 'react'
import {PieChart, Pie, Cell, Legend} from 'recharts'

const COLORS = [
  '#0088FE',
  '#00C49F',
  '#FFBB28',
  'purple',
  'Pink',
  'Orange',
  'red',
]

export default class PiechartWithPaddingComponent extends PureComponent {
  render() {
    const {data} = this.props

    return (
      <PieChart
        style={{display: 'flex'}}
        width={800}
        height={400}
        onMouseEnter={this.onPieEnter}
      >
        <Pie
          data={data}
          cx={120}
          cy={200}
          innerRadius={60}
          outerRadius={80}
          fill="#8884d8"
          paddingAngle={0}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell
              key={data.name + data.value}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
        <Legend layout="vertical" verticalAlign="middle" />
      </PieChart>
    )
  }
}
