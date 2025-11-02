import "./index.css"

const TabItem=(props)=>{
    const {tabDetails,updateActiveTabId,isActive}=props
    const {displayText,tabId}=tabDetails

    const onClickTabId=()=>{
        updateActiveTabId(tabId)
    }

    const activeTabClassName=isActive ? "active-tab-item":""

    return(
        <li className="tab-item-container">
            <button type="button" className={`tab-item-btn ${activeTabClassName}`} onClick={onClickTabId}>
                {displayText}
            </button>
        </li>
    )   
}

export default TabItem