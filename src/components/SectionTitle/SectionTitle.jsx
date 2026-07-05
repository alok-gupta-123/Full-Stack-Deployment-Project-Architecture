function SectionTitle({ title, subtitle }) {
  return (
    <div
      style={{
        textAlign: "center",
        marginBottom: "50px",
      }}
    >
      <h2
        style={{
          fontSize: "40px",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          color: "#666",
          marginTop: "10px",
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}

export default SectionTitle;