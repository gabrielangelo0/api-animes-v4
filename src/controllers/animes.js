const { Animes } = require("../models");
const redis = require("../config/redis");

async function createAnime(req, res) {
  /*
        #swagger.tags = ['Animes']
        #swagger.summary = 'Create a new anime'
        #swagger.description = 'This endpoint will create a new anime...'
    */

  /*  #swagger.requestBody = {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            $ref: "#/components/schemas/someBody"
                        }  
                    }
                }
            } 
        */

  const anime = req.body;

  if (req.user.role !== "admin") {
    return res.status(403).send({
      error: "Não autorizado",
    });
  }

  try {
    const animeCreated = await Animes.create(anime);
    res.status(201).send(animeCreated);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
}

async function getAnimes(req, res) {
  try {
    const animes = await Animes.findAll();

    return res.send(animes);
  } catch (error) {
    return res.status(500).send({
      error: error.message,
    });
  }
}

module.exports = {
  createAnime,
  getAnimes,
};
