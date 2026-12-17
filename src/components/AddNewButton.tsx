
import { useState } from "react";
import addNew from "../addNew.png";

type AddNewButtonProps = {
 toggleAddNew: () => void;
}

const AddNewButton = ({ toggleAddNew } : AddNewButtonProps) => {

  return (
    <div className="flex justify-end">
      <button onClick={() => toggleAddNew()} className="rounded-full grow-0 shrink-0 bg-violet-300 w-8 h-8">
        <p className="text-white font-semibold text-2xl">+</p>
      </button>
    </div>
  );
};

export default AddNewButton;