const { Todo } = require('../models');
const { Op } = require('sequelize');

const todoController = {
  async getAll(req, res, next) {
    try {
      const { 
        date, 
        startDate, 
        endDate, 
        status, 
        priority, 
        limit = 100, 
        offset = 0, 
        sort = 'date', 
        order = 'ASC' 
      } = req.query;

      const where = {};

      if (date) {
        where.date = date;
      } else if (startDate && endDate) {
        where.date = {
          [Op.between]: [startDate, endDate]
        };
      } else if (startDate) {
        where.date = {
          [Op.gte]: startDate
        };
      } else if (endDate) {
        where.date = {
          [Op.lte]: endDate
        };
      }

      if (status) {
        where.status = status;
      }

      if (priority) {
        where.priority = priority;
      }

      const { count, rows } = await Todo.findAndCountAll({
        where,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [[sort, order]]
      });

      res.json({
        success: true,
        data: {
          todos: rows,
          pagination: {
            total: count,
            limit: parseInt(limit),
            offset: parseInt(offset),
            hasMore: count > (parseInt(offset) + parseInt(limit))
          }
        }
      });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const todo = await Todo.findByPk(req.params.id);

      if (!todo) {
        return res.status(404).json({
          success: false,
          error: {
            message: 'Todo not found',
            code: 'TODO_NOT_FOUND'
          }
        });
      }

      res.json({
        success: true,
        data: todo
      });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const todoData = {
        title: req.body.title,
        description: req.body.description,
        datetime: req.body.datetime,
        date: req.body.datetime ? req.body.datetime.split('T')[0] : req.body.date,
        priority: req.body.priority || 'medium',
        status: req.body.status || 'pending'
      };

      const todo = await Todo.create(todoData);

      res.status(201).json({
        success: true,
        data: todo
      });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const todo = await Todo.findByPk(req.params.id);

      if (!todo) {
        return res.status(404).json({
          success: false,
          error: {
            message: 'Todo not found',
            code: 'TODO_NOT_FOUND'
          }
        });
      }

      const updateData = {};
      if (req.body.title !== undefined) updateData.title = req.body.title;
      if (req.body.description !== undefined) updateData.description = req.body.description;
      if (req.body.datetime !== undefined) {
        updateData.datetime = req.body.datetime;
        updateData.date = req.body.datetime.split('T')[0];
      } else if (req.body.date !== undefined) {
        updateData.date = req.body.date;
      }
      if (req.body.priority !== undefined) updateData.priority = req.body.priority;
      if (req.body.status !== undefined) updateData.status = req.body.status;

      await todo.update(updateData);

      res.json({
        success: true,
        data: todo
      });
    } catch (error) {
      next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const todo = await Todo.findByPk(req.params.id);

      if (!todo) {
        return res.status(404).json({
          success: false,
          error: {
            message: 'Todo not found',
            code: 'TODO_NOT_FOUND'
          }
        });
      }

      await todo.destroy();

      res.json({
        success: true,
        data: {
          message: 'Todo deleted successfully',
          id: req.params.id
        }
      });
    } catch (error) {
      next(error);
    }
  },

  async getStats(req, res, next) {
    try {
      const todos = await Todo.findAll();

      const stats = {
        total: todos.length,
        byStatus: {
          pending: todos.filter(t => t.status === 'pending').length,
          'in-progress': todos.filter(t => t.status === 'in-progress').length,
          completed: todos.filter(t => t.status === 'completed').length
        },
        byPriority: {
          low: todos.filter(t => t.priority === 'low').length,
          medium: todos.filter(t => t.priority === 'medium').length,
          high: todos.filter(t => t.priority === 'high').length
        }
      };

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = todoController;
