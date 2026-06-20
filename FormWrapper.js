// FormWrapper
function FormWrapper({ title, children, onSubmit }) {
  return (
    <div className="form-wrapper">
      <h2>{title}</h2>

      <form onSubmit={onSubmit}>
        {children}
      </form>
    </div>
  );
}
  export default FormWrapper;
  