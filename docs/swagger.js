const swaggerDocument = {
    openapi: "3.0.0",
    info: {
        title: "API de Funcionários-RH",
        version: "1.0.0",
        description: "API para gerenciamento de funcionários"
    },
    servers: [
        {
            url: "/",
            description: "Servidor atual"
        }
    ],
    tags: [{
        name: "Funcionários",
        description: "Operações relacionadas a gerenciamento de funcionários"
    }],
    paths: {
        "/api/funcionarios": {
            post: {
                tags: ["Funcionários"],
                summary: "Cadastrar funcionário",
                requestBody: {
                    required : true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Funcionario"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Funcionário cadastrado com sucesso",
                        content: {
                            "application/json": {
                                schema: {$ref: "#/components/schemas/FuncionarioCriado"}
                            }
                        }
                    },
                    400: {description: "Dados inválidos"},
                    409: {description: "Funcionário já existe"}
                }
            },
            get: {
                tags: ["Funcionários"],
                summary: "Listar todos os funcionários",
                responses: {
                    200: {
                        description: "Lista de funcionários",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {$ref: "#/components/schemas/Funcionario"}
                                }
                            }
                        }
                    },
                    500: {description: "Erro interno do servidor"}
                }
            }
        },
        "/api/funcionarios/{id}": {
            get: {
                tags: ["Funcionários"],
                summary: "Obter detalhes de um funcionário",
                parameters: [{
                    name: "id",
                    in: "path",
                    required: true,
                    schema: {type: "string", pattern: "^[0-9a-fA-F]{24}$"},
                    description: "ID MongoDB do funcionário"
                }],
                responses: {
                    200: {
                        description: "Detalhes do funcionário",
                        content: {
                            "application/json": {
                                schema: {$ref: "#/components/schemas/Funcionario"}
                            }
                        }
                    },
                    400: {description: "ID inválido"},
                    404: {description: "Funcionário não encontrado"},
                }
            },
            put: {
                tags: ["Funcionários"],
                summary: "Atualizar dados de um funcionário",
                parameters: [{
                    name: "id",
                    in: "path",
                    required: true,
                    schema: {type: "string", pattern: "^[0-9a-fA-F]{24}$"},
                    description: "ID MongoDB do funcionário"
                }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Funcionario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Dados do funcionário atualizados",
                        content: {
                            "application/json": {
                                schema: {$ref: "#/components/schemas/FuncionarioAtualizado"}
                            }
                        }
                    },
                    400: {description: "Dados ou ID inválidos"},
                    409: {description: "CPF ou e-mail já cadastrado"},
                    404: {description: "Funcionário não encontrado"},
                }
            },
            delete: {
                tags: ["Funcionários"],
                summary: "Excluir um funcionário",
                parameters: [{
                    name: "id",
                    in: "path",
                    required: true,
                    schema: {type: "string", pattern: "^[0-9a-fA-F]{24}$"},
                    description: "ID MongoDB do funcionário"
                }],
                responses: {
                    200: {description: "Funcionário excluído com sucesso"},
                    400: {description: "ID inválido"},
                    404: {description: "Funcionário não encontrado"},
                    500: {description: "Erro interno do servidor"}
                }
            }
        }
    },
    components: {
        schemas: {
            Funcionario: {
                type: "object",
                required: [
                    "nome",
                    "cpf",
                    "email",
                    "telefone",
                    "cargo",
                    "departamento",
                    "salario",
                    "dataAdmissao",
                    "status"
                ],
                properties: {
                    _id: {type: "string", example: "507f1f77bcf86cd799439011", readOnly: true},
                    nome: {type: "string", example: "João da Silva"},
                    cpf: {type: "string", example: "123.456.789-00"},
                    email: {type: "string", example: "joao.silva@example.com"},
                    telefone: {type: "string", example: "(11) 99999-9999"},
                    cargo: {type: "string", example: "Desenvolvedor"},
                    departamento: {type: "string", example: "TI"},
                    salario: {type: "number", example: 5000.00},
                    dataAdmissao: {type: "string", format: "date", example: "2026-01-01"},
                    status: {type: "string", enum: ["ativo", "inativo"], example: "ativo"}
                },
            },
            FuncionarioCriado: {
                type: "object",
                properties: {
                    mensagem: {type: "string", example: "Funcionário criado com sucesso"},
                    funcionario: {$ref: "#/components/schemas/Funcionario"}
                }
            },
            FuncionarioAtualizado: {
                type: "object",
                properties: {
                    mensagem: {type: "string", example: "Funcionário atualizado com sucesso"},
                    funcionario: {$ref: "#/components/schemas/Funcionario"}
                }
            }
        }
    }
};

module.exports = swaggerDocument;