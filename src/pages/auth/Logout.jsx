import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../../redux/actions/authActions';

function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(function() {
    dispatch(logoutUser());
    navigate('/login');
  }, [dispatch, navigate]);

  return null;
}

export default Logout;
