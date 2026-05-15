import { Card } from 'antd';
import { Meta } from 'antd/es/list/Item.js';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const Usercard = ({user}) => {
    const navigate = useNavigate()
  return (
    <div >
      <Card 
      onClick={()=> navigate(`/description/${user.id}`)}
        hoverable
        style={{ width: 240 }}
        cover={
          <img
            draggable={false}
            alt="example"
            src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
          />
        }
      >
        <Meta title={user.name} description="www.instagram.com" />
      </Card>
    </div>
  );
}

export default Usercard
