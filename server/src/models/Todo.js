module.exports = (sequelize, DataTypes) => {
  const Todo = sequelize.define('Todo', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Title is required'
        },
        len: {
          args: [1, 200],
          msg: 'Title must be between 1 and 200 characters'
        }
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: {
          args: [0, 5000],
          msg: 'Description must not exceed 5000 characters'
        }
      }
    },
    datetime: {
      type: DataTypes.DATE,
      allowNull: true,
      validate: {
        isDate: {
          msg: 'Datetime must be a valid date'
        }
      }
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: {
          msg: 'Date must be a valid date'
        },
        notEmpty: {
          msg: 'Date is required'
        }
      }
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      defaultValue: 'medium',
      allowNull: false,
      validate: {
        isIn: {
          args: [['low', 'medium', 'high']],
          msg: 'Priority must be low, medium, or high'
        }
      }
    },
    status: {
      type: DataTypes.ENUM('pending', 'in-progress', 'completed'),
      defaultValue: 'pending',
      allowNull: false,
      validate: {
        isIn: {
          args: [['pending', 'in-progress', 'completed']],
          msg: 'Status must be pending, in-progress, or completed'
        }
      }
    }
  }, {
    tableName: 'todos',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ['date']
      },
      {
        fields: ['status']
      },
      {
        fields: ['date', 'status']
      },
      {
        fields: ['priority']
      }
    ]
  });

  return Todo;
};
