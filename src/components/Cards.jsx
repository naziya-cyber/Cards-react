import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';
import './style.css';

const Cards = (props) => {
  const [saveResponse, setSaveResponse] = useState();

  const handleSaveResponse = (e) => {
    e.preventDefault();
    setSaveResponse(!saveResponse);
  };

  return (
    <div className="parent">
      <div className="card">
        <div className='top'>
          <img src={props.brandLogo} alt="logo" />
          <button>
            Save <Bookmark size={10} />
          </button>
        </div>

        <div className='center'>
          <h3>
            {props.company}
            <span> {props.datePosted}</span>
          </h3>
          <h2>{props.post}</h2>

          <div className='tag'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>

        <div className='bottom'>
          <div>
            <h3>$ {props.pay}</h3>
            <p>{props.location}</p>
          </div>

          <button onClick={handleSaveResponse}>
            {saveResponse ? "Saved ✔" : "Apply Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
