function GenereSelect({ genres, onChange }) {
  return (
    <select onChange={onChange}>
      <option value="">Seleziona un genere</option>
      {genres.map(g => (
        <option key={g.id} value={g.id}>{g.name}</option>
      ))}
    </select>
  );
}

export default GenereSelect;