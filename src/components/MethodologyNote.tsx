export function MethodologyNote() {
  return (
    <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-6 text-sm rounded-r">
      <p className="font-semibold text-blue-900 mb-2">
        Як ми маркуємо доказовість
      </p>
      <ul className="space-y-1 text-blue-800">
        <li><strong>Сильні:</strong> RCT, мета-аналізи, консенсус</li>
        <li><strong>Помірні:</strong> огляди, фізіологічна логіка + епідеміологія</li>
        <li><strong>Слабкі:</strong> окремі дослідження, попередні дані</li>
        <li><strong>Не підтверджено:</strong> немає якісних доказів</li>
        <li><strong>Маргінальна теорія:</strong> не визнана більшістю фахівців</li>
      </ul>
    </div>
  )
}
