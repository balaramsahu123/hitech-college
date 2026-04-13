import React, { useState } from "react";
import "./AllPage.css";

const AllPage = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const allData = [
    // Campus Images
    {
      id: 1,
      title: "Campus View 1",
 
      media: "/Hii Tech pic/Hii Tech pic/3.webp",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 2,
      title: "Campus View 2",
     
      media: "/Hii Tech pic/Hii Tech pic/4.webp",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 3,
      title: "Campus View 3",
  
      media: "/Hii Tech pic/Hii Tech pic/5.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 4,
      title: "Campus View 4",
  
      media: "/Hii Tech pic/Hii Tech pic/6.webp",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 5,
      title: "Campus View 5",
      
      media: "/Hii Tech pic/Hii Tech pic/7.webp",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 6,
      title: "Campus View 6",
     
      media: "/Hii Tech pic/Hii Tech pic/8.webp",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 7,
      title: "Campus View 7",

      media: "/Hii Tech pic/Hii Tech pic/9.webp",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 8,
      title: "Campus View 8",
    
      media: "/Hii Tech pic/Hii Tech pic/10.webp",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 9,
      title: "Campus View 9",
  
      media: "/Hii Tech pic/Hii Tech pic/14.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 10,
      title: "Campus View 10",
  
      media: "/Hii Tech pic/Hii Tech pic/15.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 11,
      title: "Campus View 11",
    
      media: "/Hii Tech pic/Hii Tech pic/16.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 12,
      title: "Campus View 12",
      
      media: "/Hii Tech pic/Hii Tech pic/17.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 13,
      title: "Campus View 13",
    
      media: "/Hii Tech pic/Hii Tech pic/18.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 14,
      title: "Campus View 14",
   
      media: "/Hii Tech pic/Hii Tech pic/19.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 15,
      title: "Campus View 15",
  
      media: "/Hii Tech pic/Hii Tech pic/20.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 16,
      title: "Campus View 16",
 
      media: "/Hii Tech pic/Hii Tech pic/21.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 17,
      title: "Campus View 17",
      
      media: "/Hii Tech pic/Hii Tech pic/22.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 18,
      title: "Campus View 18",
   
      media: "/Hii Tech pic/Hii Tech pic/23.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 19,
      title: "Campus View 19",
  
      media: "/Hii Tech pic/Hii Tech pic/24.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 20,
      title: "Campus View 20",
    
      media: "/Hii Tech pic/Hii Tech pic/25.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 21,
      title: "Campus View 21",
    
      media: "/Hii Tech pic/Hii Tech pic/26.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 22,
      title: "Campus View 22",
      
      media: "/Hii Tech pic/Hii Tech pic/27.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 23,
      title: "Campus View 23",
      
      media: "/Hii Tech pic/Hii Tech pic/28.jpg",
      type: "image",
      description: "Campus gallery image"
    },
    {
      id: 24,
      title: "Campus View 24",
    
      media: "/Hii Tech pic/Hii Tech pic/29.jpg",
      type: "image",
      description: "Campus gallery image"
    },

  ];

  return (
    <div className="allpage-container">

      {/* HEADER */}
      <div className="allpage-header">
        <h2>Gallery</h2>
        <p>Explore our campus moments</p>
      </div>

      {/* GRID */}
      <div className="allpage-grid">
        {allData.map((item) => (
          <div
            key={item.id}
            className="allpage-card"
            onClick={() => setSelectedItem(item)}
          >
            <div className="media-wrapper">
              <img src={item.media} alt={item.title} />
            </div>

            <div className="allpage-overlay">
              <span>Click to View</span>
            </div>

            
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedItem && (
        <div
          className="allpage-modal"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="modal-close"
              onClick={() => setSelectedItem(null)}
            >
              &times;
            </span>

            <img
              src={selectedItem.media}
              alt={selectedItem.title}
              className="modal-media"
            />

            {/* <h3>{selectedItem.title}</h3>
            <p>{selectedItem.description}</p> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPage;