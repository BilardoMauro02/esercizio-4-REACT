function Button({type = "button", onClick, variant, children}) {
    return(
        <button className="button"
        type = {type}
        onClick={onClick}
        variant={variant}
        >
            {children}
        </button>
    )
}

export default Button;