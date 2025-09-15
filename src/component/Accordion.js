import { useState } from "react";
import data from "./data";

export default function Accordion() {
    const [selected, setSelected] = useState(null);
    const [enableMultiSelection, setEnableMultiSelection] = useState(false);
    const [multiple, setMultiple] = useState([]);

    const handleSingleSelection = (getCurrentId) => {
        setSelected(getCurrentId === selected ? null : getCurrentId);
    };

    const handleMultiSelection = (getCurrentId) => {
        let cpyMultiple = [...multiple];
        const findIndexOfCurrentId = cpyMultiple.indexOf(getCurrentId);

        if (findIndexOfCurrentId === -1) {
            cpyMultiple.push(getCurrentId);
        } else {
            cpyMultiple.splice(findIndexOfCurrentId, 1);
        }
        setMultiple(cpyMultiple);
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
            <button 
                onClick={() => setEnableMultiSelection(!enableMultiSelection)} 
                className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
            >
                {enableMultiSelection ? "Disable Multi Selection" : "Enable Multi Selection"}
            </button>
            <div className="accordion">
                {data && data.length > 0 ? (
                    data.map((dataItem) => (
                        <div key={dataItem.id} className="border-b last:border-none">
                            <div 
                                onClick={enableMultiSelection ? () => handleMultiSelection(dataItem.id) : () => handleSingleSelection(dataItem.id)} 
                                className="flex justify-between items-center cursor-pointer py-4 px-2 hover:bg-gray-100 transition"
                            >
                                <h3 className="text-lg font-semibold">{dataItem.question}</h3>
                                <span className="text-xl">{enableMultiSelection && (multiple.indexOf(dataItem.id) !== -1 ? '-' : '+')}</span>
                            </div>
                            {(selected === dataItem.id || multiple.indexOf(dataItem.id) !== -1) && (
                                <div className="p-4 text-gray-700 bg-gray-50 rounded-md">
                                    {dataItem.answer}
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="text-center text-gray-500">No data found!</div>
                )}
            </div>
        </div>
    );
}