function Select({ options, onChange, defaultLabel = "Seleziona" }) {
  return (
    <select onChange={onChange}>
      <option value="">{defaultLabel}</option>
      {options.map(opt => (
        <option key={opt.id} value={opt.id}>{opt.name}</option>
      ))}
    </select>
  );
}

export default Select;
